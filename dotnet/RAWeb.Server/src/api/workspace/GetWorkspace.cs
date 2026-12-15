using System.Text;
using RAWeb.Server.Management;
using RAWeb.Server.Utilities;

namespace RAWeb.Server.Api;

internal static class GetWorkspaceEndpoint {
  private static readonly Logger s_logger = new("workspace");

  internal static void Map(IEndpointRouteBuilder app) {
    app.MapGet("/api/workspace", Handle).AllowWorkspaceAuthTicket();
    app.MapGet("/webfeed.aspx", Handle).AllowWorkspaceAuthTicket();
  }

  private static IResult Handle(HttpContext ctx, string? terminalServer = "", string? mergeTerminalServers = "0") {
    var userInfo = UserInformation.FromHttpRequestSafe(ctx.Request);
    if (userInfo is null) {
      var pathBase = ctx.Request.PathBase.Value ?? string.Empty;
      return Results.Redirect($"{pathBase}/api/auth/authenticate-workspace");
    }

    var schemaVersion = WorkspaceBuilder.SchemaVersion.v1_1;
    var acceptHeader = ctx.Request.Headers.Accept.ToString().ToLowerInvariant();
    if (acceptHeader.Contains("radc_schema_version=2.0")) {
      schemaVersion = WorkspaceBuilder.SchemaVersion.v2;
    }
    else if (acceptHeader.Contains("radc_schema_version=2.1")) {
      schemaVersion = WorkspaceBuilder.SchemaVersion.v2_1;
    }

    var supportsReadRegistryApps = ctx.Items["c.disableReadRegistryApps"] as bool? != true;

    try {
      var iisBase = ctx.Request.PathBase.HasValue ? ctx.Request.PathBase + "/" : "/";
      var workspaceBuilder = new WorkspaceBuilder(
        schemaVersion,
        userInfo,
        ctx.Request.Host.Host,
        mergeTerminalServers == "1",
        terminalServer ?? "",
        iisBase,
        supportsReadRegistryApps ? ManagementServiceClient.Proxy : null
      );
      var workspaceXml = workspaceBuilder.GetWorkspaceXmlString("resources", "multiuser-resources", httpContext: ctx);

      // visible in the browser dev tools network timing tab
      ctx.Response.Headers["Server-Timing"] = workspaceBuilder.ServerTimingHeader;

      var contentType = schemaVersion >= WorkspaceBuilder.SchemaVersion.v2
        ? "application/x-msts-radc+xml"
        : "text/xml";

      return Results.Content(workspaceXml, contentType, Encoding.UTF8);
    }
    catch (EndpointNotFoundException ex) {
      s_logger.WriteLogline($"The management service could not be reached while building the workspace: {ex}");
      return Results.Problem("The workspace could not be loaded.", statusCode: 500);
    }
  }
}
