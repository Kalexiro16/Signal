package com.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.backend.entity.Attachment;

public interface AttachmentRepository extends JpaRepository<Attachment, Long> {

}