package com.chatapp.userservice.dto;

import com.chatapp.userservice.entity.Theme;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UpdateThemeRequest {

    @NotNull(message = "theme is required")
    private Theme theme;
}
