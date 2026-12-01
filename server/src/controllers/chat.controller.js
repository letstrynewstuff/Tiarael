import * as chat from "../models/chat.model.js";
import { AppError } from "../utils/AppError.js";

const TOKEN_HEADER = "x-chat-token";
const str = (v, max) =>
  String(v ?? "")
    .trim()
    .slice(0, max);

/** Finds the caller's conversation by their private token, or by their account. */
async function findMine(req) {
  let conv = await chat.findByToken(req.get(TOKEN_HEADER));

  // A token from a different signed-in account must not leak that chat.
  if (conv && req.user && conv.user_id && conv.user_id !== req.user.id)
    conv = null;

  if (!conv && req.user) conv = await chat.findByUser(req.user.id);
  return conv;
}

export async function getMine(req, res) {
  const conv = await findMine(req);
  const rows = conv ? await chat.listMessages(conv.id) : [];
  res.json({ messages: rows.map(chat.toMessage) });
}

export async function send(req, res) {
  const text = str(req.body?.text, 1001);
  if (!text) throw new AppError(400, "Please type a message.");
  if (text.length > 1000)
    throw new AppError(400, "Messages can be up to 1000 characters.");

  let conv = await findMine(req);
  let token; // only returned when a new conversation starts

  if (!conv) {
    const name = req.user?.name ?? str(req.body?.name, 80);
    const email = (req.user?.email ?? str(req.body?.email, 200)).toLowerCase();
    if (!name) throw new AppError(400, "Please enter your name.");
    if (email && !/^\S+@\S+\.\S+$/.test(email))
      throw new AppError(400, "Please enter a valid email.");

    token = chat.newToken();
    conv = await chat.create({
      name,
      email,
      userId: req.user?.id ?? null,
      token,
    });
  } else if (req.user && !conv.user_id) {
    await chat.linkUser(conv.id, req.user); // guest chat now belongs to the account
  }

  const row = await chat.addMessage(conv.id, "user", text);
  res.status(201).json({ message: chat.toMessage(row), token });
}
