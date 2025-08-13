package com.gmailreplica.data.local;

import androidx.annotation.NonNull;
import androidx.room.Entity;
import androidx.room.PrimaryKey;

import java.util.List;

@Entity(tableName = "mails")
public class MailEntity {
    @PrimaryKey
    @NonNull
    public String id;
    public String fromUserId;
    public String toUserId;
    public String subject;
    public String body;
    public String labelsCsv; // store labels as CSV for simplicity
    public boolean isRead;
    public boolean isStarred;
    public boolean isDeleted;
    public String createdAt;
    public String updatedAt;
}

