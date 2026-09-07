package com.chatapp.userservice.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UpdateReadReceiptsRequest {

    @NotNull(message = "readReceiptsEnabled is required")
    private Boolean readReceiptsEnabled;
}
