package com.technicaltest.parkee.ticket.dto;

public record UploadResponse(
        String originalFilename,
        String storedFilename,
        String contentType,
        long size,
        String url
) { }