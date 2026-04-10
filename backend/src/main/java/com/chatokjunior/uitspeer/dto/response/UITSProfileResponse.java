package com.chatokjunior.uitspeer.dto.response;

import com.chatokjunior.uitspeer.entity.DepartmentType;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Builder;
import lombok.Data;

import java.nio.Buffer;
@JsonInclude(JsonInclude.Include.NON_NULL)
@Data
@Builder
public class UITSProfileResponse {
    private DepartmentType department;
    private int batch;
    private String studentId;
}
