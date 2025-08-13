package com.gmailreplica.data.local;

import androidx.room.Dao;
import androidx.room.Insert;
import androidx.room.OnConflictStrategy;
import androidx.room.Query;

import java.util.List;

@Dao
public interface MailDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void upsertAll(List<MailEntity> mails);

    @Query("SELECT * FROM mails ORDER BY createdAt DESC")
    List<MailEntity> getAll();

    @Query("DELETE FROM mails")
    void clear();
}

