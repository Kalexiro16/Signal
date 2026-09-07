package com.backend.service;
import java.io.File;
import java.net.MalformedURLException;
import java.nio.file.Path;
import java.nio.file.Paths;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.backend.entity.Attachment;
import com.backend.repository.AttachmentRepository;
import com.backend.service.AttachmentService;

@Service
public class AttachmentServiceImpl implements AttachmentService {
	
    private final AttachmentRepository attachmentRepository;

    public AttachmentServiceImpl(AttachmentRepository attachmentRepository) {
        this.attachmentRepository = attachmentRepository;
    }
    
    @Override
    public Attachment uploadFile(MultipartFile file) {

        try {

            String fileName = file.getOriginalFilename();

            File uploadDir = new File("uploads");

            if (!uploadDir.exists()) {
                uploadDir.mkdirs();
            }

            String filePath = uploadDir.getAbsolutePath() + File.separator + fileName;

            file.transferTo(new File(filePath));
            
            Attachment attachment = new Attachment();
            attachment.setFileName(fileName);
            attachment.setFilePath(filePath);

            return attachmentRepository.save(attachment);

        } catch (Exception e) {
        	 e.printStackTrace();
        	    throw new RuntimeException("File Upload Failed", e);
        }
    }

    @Override
    public Resource getFile(Long id) {

        Attachment attachment = attachmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("File Not Found"));

        try {

            Path path = Paths.get(attachment.getFilePath());

            Resource resource = new UrlResource(path.toUri());

            return resource;

        } catch (MalformedURLException e) {
            throw new RuntimeException("Invalid File Path");
        }
    }
    
    @Override
    public void deleteFile(Long id) {

        Attachment attachment = attachmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("File Not Found"));

        File file = new File(attachment.getFilePath());

        if (file.exists()) {
            file.delete();
        }

        attachmentRepository.delete(attachment);
    }
}