import axios from "axios";

const ACCESS_TOKEN = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbGVraHlhNjEyMkBnbWFpbC5jb20iLCJleHAiOjE3ODI4OTMyOTAsImlhdCI6MTc4Mjg5MjM5MCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImQ1YzVmMjg0LWFjNGMtNGU1Yy1iMGVmLTMwYWM0ZTk5MWQ2NCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImVyYXZlbGx5IGFsZWtoeWEiLCJzdWIiOiJjNmJkMjQxZi1kZTQzLTQ3ZjktYjlkNC1kMjZkZDgyNjRhZTEifSwiZW1haWwiOiJhbGVraHlhNjEyMkBnbWFpbC5jb20iLCJuYW1lIjoiZXJhdmVsbHkgYWxla2h5YSIsInJvbGxObyI6IjIzMTFjczAxMDE4NSIsImFjY2Vzc0NvZGUiOiJ4cFFkZGQiLCJjbGllbnRJRCI6ImM2YmQyNDFmLWRlNDMtNDdmOS1iOWQ0LWQyNmRkODI2NGFlMSIsImNsaWVudFNlY3JldCI6IlZmQnB1alZLUWNqanhBalgifQ.ylZSQRiSD51eOGz8AXOEEG2IuDlQRyf38OByMy79qHUBearerBearer";
export async function Log(stack, level, pkg, message) {
  try {
    await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (err) {
    console.log("Log failed:", err.message);
  }
}