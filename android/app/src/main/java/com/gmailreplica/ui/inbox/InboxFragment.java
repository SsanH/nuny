package com.gmailreplica.ui.inbox;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;
import androidx.recyclerview.widget.LinearLayoutManager;

import com.gmailreplica.data.remote.ApiService;
import com.gmailreplica.data.remote.ServiceLocator;
import com.gmailreplica.data.remote.dto.MailDto;
import com.gmailreplica.databinding.FragmentInboxBinding;

import java.util.ArrayList;
import java.util.List;

import retrofit2.Call;
import retrofit2.Callback;
import retrofit2.Response;

public class InboxFragment extends Fragment {
    private FragmentInboxBinding binding;
    private final List<MailDto> items = new ArrayList<>();
    private MailListAdapter adapter;
    private String userId;

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        binding = FragmentInboxBinding.inflate(inflater, container, false);
        binding.recycler.setLayoutManager(new LinearLayoutManager(requireContext()));
        adapter = new MailListAdapter(items);
        binding.recycler.setAdapter(adapter);

        userId = getArguments() != null ? getArguments().getString("userId") : null;
        loadInbox();
        return binding.getRoot();
    }

    private void loadInbox() {
        if (userId == null) {
            Toast.makeText(requireContext(), "No user", Toast.LENGTH_SHORT).show();
            return;
        }
        ApiService api = ServiceLocator.api(requireContext());
        binding.progressBar.setVisibility(View.VISIBLE);
        api.getMails(userId).enqueue(new Callback<List<MailDto>>() {
            @Override
            public void onResponse(@NonNull Call<List<MailDto>> call, @NonNull Response<List<MailDto>> response) {
                binding.progressBar.setVisibility(View.GONE);
                if (response.isSuccessful() && response.body() != null) {
                    items.clear();
                    items.addAll(response.body());
                    adapter.notifyDataSetChanged();
                } else {
                    Toast.makeText(requireContext(), "Failed to load inbox", Toast.LENGTH_SHORT).show();
                }
            }

            @Override
            public void onFailure(@NonNull Call<List<MailDto>> call, @NonNull Throwable t) {
                binding.progressBar.setVisibility(View.GONE);
                Toast.makeText(requireContext(), "Network error", Toast.LENGTH_SHORT).show();
            }
        });
    }
}

