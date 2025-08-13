package com.gmailreplica.data.remote;

import com.gmailreplica.data.remote.dto.AuthRequest;
import com.gmailreplica.data.remote.dto.AuthResponse;
import com.gmailreplica.data.remote.dto.LabelDto;
import com.gmailreplica.data.remote.dto.MailDto;
import com.gmailreplica.data.remote.dto.RegisterRequest;
import com.gmailreplica.data.remote.dto.UserDto;

import java.util.List;

import retrofit2.Call;
import retrofit2.http.Body;
import retrofit2.http.DELETE;
import retrofit2.http.GET;
import retrofit2.http.Header;
import retrofit2.http.PATCH;
import retrofit2.http.POST;
import retrofit2.http.Path;

public interface ApiService {
    String USER_ID_HEADER = "user-id";

    // Auth
    @POST("/api/tokens")
    Call<AuthResponse> login(@Body AuthRequest request);

    @POST("/api/users")
    Call<UserDto> register(@Body RegisterRequest request);

    @GET("/api/users/{id}")
    Call<UserDto> getUser(@Path("id") String id);

    // Mails
    @GET("/api/mails")
    Call<List<MailDto>> getMails(@Header(USER_ID_HEADER) String userId);

    @POST("/api/mails")
    Call<MailDto> sendMail(@Header(USER_ID_HEADER) String userId, @Body MailDto mail);

    @GET("/api/mails/{id}")
    Call<MailDto> getMail(@Header(USER_ID_HEADER) String userId, @Path("id") String id);

    @PATCH("/api/mails/{id}")
    Call<MailDto> updateMail(@Header(USER_ID_HEADER) String userId, @Path("id") String id, @Body MailDto update);

    @DELETE("/api/mails/{id}")
    Call<Void> deleteMail(@Header(USER_ID_HEADER) String userId, @Path("id") String id);

    @GET("/api/mails/search/{query}")
    Call<List<MailDto>> search(@Header(USER_ID_HEADER) String userId, @Path("query") String query);

    // Labels
    @GET("/api/labels")
    Call<List<LabelDto>> getLabels(@Header(USER_ID_HEADER) String userId);

    @POST("/api/labels")
    Call<LabelDto> createLabel(@Header(USER_ID_HEADER) String userId, @Body LabelDto label);

    @PATCH("/api/labels/{id}")
    Call<LabelDto> updateLabel(@Header(USER_ID_HEADER) String userId, @Path("id") String id, @Body LabelDto label);

    @DELETE("/api/labels/{id}")
    Call<Void> deleteLabel(@Header(USER_ID_HEADER) String userId, @Path("id") String id);
}

