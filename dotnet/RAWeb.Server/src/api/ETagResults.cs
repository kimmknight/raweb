using System.Security.Cryptography;
using Microsoft.Net.Http.Headers;

namespace RAWeb.Server.Api;

internal static class ETagResults {
  /// <summary>
  /// Returns the bytes with an ETag that is derived from their contents. When the request's
  /// <c>If-None-Match</c> header already has that ETag, a 304 response is returned instead.
  /// </summary>
  /// <param name="downloadFileName">When set, the response is served as a file download with this name.</param>
  internal static IResult Bytes(HttpContext ctx, byte[] data, string contentType, string? downloadFileName = null) {
    if (TrySetETag(ctx, SHA256.HashData(data))) {
      return Results.StatusCode(StatusCodes.Status304NotModified);
    }

    return downloadFileName is null
      ? Results.Bytes(data, contentType)
      : Results.File(data, contentType, downloadFileName);
  }

  /// <summary>
  /// Sets the <c>ETag</c> and <c>Cache-Control</c> response headers from a SHA-256 hash of the content.
  /// Use this directly when the content is too large to hold in memory.
  /// </summary>
  /// <returns>
  /// <c>true</c> when the request's <c>If-None-Match</c> header already has this ETag, in which case
  /// the caller should respond with a 304 and no body.
  /// </returns>
  internal static bool TrySetETag(HttpContext ctx, byte[] contentHash) {
    var entityTag = new EntityTagHeaderValue($"\"{Convert.ToHexString(contentHash)[..32]}\"");

    ctx.Response.Headers.ETag = entityTag.ToString();
    ctx.Response.Headers.CacheControl = "private, no-cache";

    var requestTags = ctx.Request.GetTypedHeaders().IfNoneMatch;
    return requestTags.Any(tag => tag == EntityTagHeaderValue.Any || tag.Compare(entityTag, useStrongComparison: false));
  }
}
