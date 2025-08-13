package com.gmailreplica.ui.inbox;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;

import com.gmailreplica.R;
import com.gmailreplica.data.remote.dto.MailDto;

import java.util.List;

public class MailListAdapter extends RecyclerView.Adapter<MailListAdapter.VH> {
    private final List<MailDto> items;

    public MailListAdapter(List<MailDto> items) {
        this.items = items;
    }

    @NonNull
    @Override
    public VH onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View v = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_mail, parent, false);
        return new VH(v);
    }

    @Override
    public void onBindViewHolder(@NonNull VH holder, int position) {
        MailDto m = items.get(position);
        holder.subject.setText(m.subject != null && !m.subject.isEmpty() ? m.subject : "(no subject)");
        holder.snippet.setText(m.body);
    }

    @Override
    public int getItemCount() {
        return items.size();
    }

    static class VH extends RecyclerView.ViewHolder {
        TextView subject;
        TextView snippet;
        VH(@NonNull View itemView) {
            super(itemView);
            subject = itemView.findViewById(R.id.subject);
            snippet = itemView.findViewById(R.id.snippet);
        }
    }
}

