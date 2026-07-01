import { api } from "./api";

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbGVraHlhNjEyMkBnbWFpbC5jb20iLCJleHAiOjE3ODI4ODkzMDQsImlhdCI6MTc4Mjg4ODQwNCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjkxZWJmNThmLTMwOWUtNDEyMy1hNzg3LTExYjVkMTFiNTVhNiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImVyYXZlbGx5IGFsZWtoeWEiLCJzdWIiOiJjNmJkMjQxZi1kZTQzLTQ3ZjktYjlkNC1kMjZkZDgyNjRhZTEifSwiZW1haWwiOiJhbGVraHlhNjEyMkBnbWFpbC5jb20iLCJuYW1lIjoiZXJhdmVsbHkgYWxla2h5YSIsInJvbGxObyI6IjIzMTFjczAxMDE4NSIsImFjY2Vzc0NvZGUiOiJ4cFFkZGQiLCJjbGllbnRJRCI6ImM2YmQyNDFmLWRlNDMtNDdmOS1iOWQ0LWQyNmRkODI2NGFlMSIsImNsaWVudFNlY3JldCI6IlZmQnB1alZLUWNqanhBalgifQ.CU6cvTgfRgvIlyaYdQ1iaT4Zq--BuW1kG4Skccx670g";

export const getNotifications = async (page = 1, limit = 10, type = "") => {
  const response = await api.get("/notifications", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      page,
      limit,
      notification_type: type,
    },
  });

  return response.data;
};