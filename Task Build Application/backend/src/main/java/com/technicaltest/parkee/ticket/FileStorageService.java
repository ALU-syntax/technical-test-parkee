package com.technicaltest.parkee.ticket;

import com.technicaltest.parkee.config.FileStorageProperties;
import com.technicaltest.parkee.ticket.dto.TicketRes;
import com.technicaltest.parkee.ticket.dto.UploadResponse;
import com.technicaltest.parkee.utils.FilenameUtils;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileStorageService {

    private final Path root;

    public FileStorageService(FileStorageProperties props) throws IOException {
        this.root = Paths.get(props.location()).toAbsolutePath().normalize();
        Files.createDirectories(this.root);
    }

    public UploadResponse store(MultipartFile file) throws IOException {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Empty file");
        }
        String original = StringUtils.cleanPath(file.getOriginalFilename() == null ? "file" : file.getOriginalFilename());
        String ext = FilenameUtils.extensionOf(original);
        String stored = UUID.randomUUID() + ext;

        Path target = root.resolve(stored).normalize();
        try (var in = file.getInputStream()) {
            Files.copy(in, target, StandardCopyOption.REPLACE_EXISTING);
        }

        String ct = file.getContentType() != null ? file.getContentType() : MediaType.APPLICATION_OCTET_STREAM_VALUE;
        return new UploadResponse(original, stored, ct, file.getSize(), "/files/" + stored);
    }


    public Resource loadAsResource(String stored) throws MalformedURLException {
        Path path = root.resolve(stored).normalize();
        Resource resource = new UrlResource(path.toUri());
        if (!resource.exists() || !resource.isReadable()) {
            throw new IllegalArgumentException("File not found: " + stored);
        }
        return resource;
    }
}
