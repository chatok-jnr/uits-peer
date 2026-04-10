package com.chatokjunior.uitspeer.repository;

import com.chatokjunior.uitspeer.entity.DepartmentType;
import com.chatokjunior.uitspeer.entity.UITSProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.*;

public interface UITSProfileRepository extends JpaRepository<UITSProfile, UUID> {
    Optional<UITSProfile> findByUserId(UUID uuid);
    List<UITSProfile> findAllByStudentId(String studentId);
    List<UITSProfile> findAllByDepartment(DepartmentType department);
    List<UITSProfile> findAllByDepartmentAndBatch(DepartmentType department, int batch);
}
