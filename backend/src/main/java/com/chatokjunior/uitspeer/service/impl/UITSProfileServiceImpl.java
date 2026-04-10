package com.chatokjunior.uitspeer.service.impl;

import com.chatokjunior.uitspeer.dto.request.UITSProfileRequest;
import com.chatokjunior.uitspeer.dto.response.UITSProfileResponse;
import com.chatokjunior.uitspeer.entity.DepartmentType;
import com.chatokjunior.uitspeer.service.UITSProfileService;

import java.util.List;
import java.util.UUID;

public class UITSProfileServiceImpl implements UITSProfileService {
    @Override
    public UITSProfileResponse createUITSProfile(UUID userID, UITSProfileRequest request) {
        return null;
    }

    @Override
    public UITSProfileResponse getUITSProfileById(UUID userID) {
        return null;
    }

    @Override
    public List<UITSProfileResponse> getAllUITSProfiles() {
        return List.of();
    }

    @Override
    public List<UITSProfileResponse> getAllUITSProfilesByStudentId(String studentId) {
        return List.of();
    }

    @Override
    public List<UITSProfileResponse> getAllUITSProfilesByDepartment(DepartmentType department) {
        return List.of();
    }

    @Override
    public List<UITSProfileResponse> getAllUITSProfilesByDepartmentAndBatch(DepartmentType departmentType) {
        return List.of();
    }
}
