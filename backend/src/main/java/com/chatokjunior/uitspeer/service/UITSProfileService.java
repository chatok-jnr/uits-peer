package com.chatokjunior.uitspeer.service;

import com.chatokjunior.uitspeer.dto.request.UITSProfileRequest;
import com.chatokjunior.uitspeer.dto.response.UITSProfileResponse;
import com.chatokjunior.uitspeer.entity.DepartmentType;

import java.util.*;

public interface UITSProfileService {
    UITSProfileResponse createUITSProfile(UUID userID, UITSProfileRequest request);
    UITSProfileResponse getUITSProfileById(UUID userID);
    List<UITSProfileResponse> getAllUITSProfiles();
    List<UITSProfileResponse> getAllUITSProfilesByStudentId(String studentId);
    List<UITSProfileResponse> getAllUITSProfilesByDepartment(DepartmentType department);
    List<UITSProfileResponse> getAllUITSProfilesByDepartmentAndBatch(DepartmentType departmentType);
}
