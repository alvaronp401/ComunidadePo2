package com.refugio.resource;

import com.refugio.domain.LegalTerm;
import com.refugio.service.LegalService;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import io.vertx.core.http.HttpServerRequest;
import jakarta.annotation.security.RolesAllowed;

@Path("/api/legal")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class LegalResource {

    @Inject
    LegalService legalService;

    @GET
    @Path("/terms/{type}")
    public Response getTerm(@PathParam("type") String type) {
        LegalTerm term = legalService.getCurrentTerm(type.toUpperCase());
        if (term == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(term).build();
    }

    @POST
    @Path("/accept")
    public Response acceptTerm(AcceptTermRequest request, @Context HttpServerRequest httpRequest) {
        try {
            String email = request.email != null ? request.email : "guest@refugio.com";

            // Mock ID logic moved to Service or robust lookup
            // We defer to service to find/create user
            String ip = httpRequest.remoteAddress().host();
            String userAgent = httpRequest.getHeader("User-Agent");

            System.out.println("Processing acceptance for: " + email);
            legalService.registerAcceptanceByEmail(email, request.termType, ip, userAgent);
            return Response.ok().build();
        } catch (Exception e) {
            e.printStackTrace();
            return Response.serverError().entity("Error: " + e.getMessage()).build();
        }
    }

    @GET
    @Path("/audit")
    @RolesAllowed("admin")
    public Response getAuditLog() {
        return Response.ok(legalService.getAuditLog()).build();
    }

    // DTO
    public static class AcceptTermRequest {
        public String termType;
        public String email;
    }
}
