// Associate this CloudFront Function with the static behavior's viewer-request event.
// Private S3 REST origins do not resolve directory indexes themselves.
function handler(event) {
	var request = event.request;
	var uri = request.uri;
	if (uri.endsWith("/")) {
		request.uri += "index.html";
	} else if (uri.split("/").pop().indexOf(".") === -1) {
		request.uri += "/index.html";
	}
	return request;
}
