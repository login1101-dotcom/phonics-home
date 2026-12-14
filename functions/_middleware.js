// www.55englishtools.com で来たら、wwwなしの同じページへ301で転送する（重複ページ対策）
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "www.55englishtools.com") {
    url.hostname = "55englishtools.com";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
