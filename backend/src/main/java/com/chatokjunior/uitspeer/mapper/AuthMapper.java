package com.chatokjunior.uitspeer.mapper;

import com.chatokjunior.uitspeer.dto.request.AuthRequest;
import com.chatokjunior.uitspeer.dto.response.AuthResponse;
import com.chatokjunior.uitspeer.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring")
public interface AuthMapper {
    AuthMapper INSTANCE = Mappers.getMapper(AuthMapper.class);

    // register request to entity
    User register(AuthRequest.Register request);

    // update request to entity
    User update(AuthRequest.Update request);

    // response after register
    AuthResponse.UserResponse userResponse(User user);
}
