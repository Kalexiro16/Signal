package com.backend.service;

import org.springframework.web.multipart.MultipartFile;

import org.springframework.core.io.Resource;

import com.backend.entity.Attachment;

public interface AttachmentService {
	 Attachment uploadFile(MultipartFile file);
	 
	 Resource getFile(Long id);
	 
	 void deleteFile(Long id);

}
