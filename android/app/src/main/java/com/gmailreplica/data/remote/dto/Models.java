package com.gmailreplica.data.remote.dto;

import com.google.gson.annotations.SerializedName;
import java.util.ArrayList;
import java.util.List;

public class Models { }

// Auth
class AuthRequest {
    public String username;
    public String password;
}

class AuthResponse {
    @SerializedName("userId")
    public String userId;
    public String message;
}

// User
class UserDto {
    public String id;
    public String username;
    public String email;
    public String name;
    public String profilePicture;
}

class RegisterRequest {
    public String username;
    public String password;
    public String email;
    public String name;
    public String profilePicture;
}

// Mail
class MailDto {
    public String id;
    public String fromUserId;
    public String toUserId;
    public String subject;
    public String body;
    public List<String> labels = new ArrayList<>();
    public boolean isRead;
    public boolean isStarred;
    public boolean isDeleted;
    public String createdAt;
    public String updatedAt;
}

// Label
class LabelDto {
    public String id;
    public String name;
    public String color;
    public String userId;
    public String createdAt;
    public String updatedAt;
}

