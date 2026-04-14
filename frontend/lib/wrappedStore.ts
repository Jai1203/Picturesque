export function saveWrapped(data: any) {
  fetch("http://127.0.0.1:8001/wrapped/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: "demo-user",
      wrapped: data,
    }),
  });
}
