package com.chatokjunior.uitspeer.dto.request;

import com.chatokjunior.uitspeer.entity.DepartmentType;
import jakarta.validation.constraints.Min;
import lombok.Data;

@Data
public class UITSProfileRequest {
    private DepartmentType department;
    @Min(1)
    private int batch;
    private String studentId;
}
