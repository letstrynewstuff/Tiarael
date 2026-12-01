import axiosClient from "./axios.js";

const TOKEN_KEY = "tiarael.chat.token";

export const getChatToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

export const saveChatToken = (token) => {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    /* ignore */
  }
};

const headers = () => {
  const t = getChatToken();
  return t ? { "x-chat-token": t } : {};
};

export const getMyChatRequest = () =>
  axiosClient.get("/chat", { headers: headers() });

// export const sendChatRequest = ({ text, name, email }) =>
//   axiosClient.post(
//     "/chat/messages",
//     { text, name, email },
//     { headers: headers() },
//   );
export const sendChatRequest = ({ text, name, email }) =>
  axiosClient.post(
    "/chat/messages",
    { text, name, email },
    { headers: headers(), silent: true },
  );