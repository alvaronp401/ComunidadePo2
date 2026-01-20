package com.refugio.api;

import com.refugio.service.LessonService;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.Map;

@Path("/api/lessons")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class LessonResource {

    @Inject
    LessonService service;

    // TODO: Replace with JWT Principal
    private String getCurrentUser() {
        return "demo-user-001";
    }

    @GET
    @Path("/progress")
    public Map<String, Boolean> getProgress() {
        return service.getUserProgress(getCurrentUser());
    }

    @POST
    @Path("/{lessonId}/toggle")
    public boolean toggleLesson(@PathParam("lessonId") String lessonId) {
        return service.toggleLesson(getCurrentUser(), lessonId);
    }
}
