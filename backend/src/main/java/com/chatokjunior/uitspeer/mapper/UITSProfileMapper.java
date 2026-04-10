package com.chatokjunior.uitspeer.mapper;

import com.chatokjunior.uitspeer.dto.request.UITSProfileRequest;
import com.chatokjunior.uitspeer.dto.response.UITSProfileResponse;
import com.chatokjunior.uitspeer.entity.UITSProfile;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring")
public interface UITSProfileMapper {
    UITSProfileMapper INSTANCE = Mappers.getMapper(UITSProfileMapper.class);

   UITSProfile toUITSProfile(UITSProfileRequest request);
   UITSProfileResponse toUITSProfileResponse(UITSProfile uiTSProfile);
}
