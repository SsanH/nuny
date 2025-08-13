package com.gmailreplica.ui.auth;

import android.os.Bundle;
import android.text.TextUtils;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;
import androidx.navigation.Navigation;

import com.gmailreplica.R;
import com.gmailreplica.data.remote.ApiService;
import com.gmailreplica.data.remote.ServiceLocator;
import com.gmailreplica.data.remote.dto.AuthRequest;
import com.gmailreplica.data.remote.dto.AuthResponse;
import com.gmailreplica.databinding.FragmentLoginBinding;

import retrofit2.Call;
import retrofit2.Callback;
import retrofit2.Response;

public class LoginFragment extends Fragment {
    private FragmentLoginBinding binding;

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        binding = FragmentLoginBinding.inflate(inflater, container, false);

        binding.btnLogin.setOnClickListener(v -> attemptLogin());
        binding.btnGotoRegister.setOnClickListener(v ->
                Navigation.findNavController(v).navigate(R.id.action_loginFragment_to_registerFragment)
        );

        return binding.getRoot();
    }

    private void attemptLogin() {
        String username = binding.inputUsername.getText().toString().trim();
        String password = binding.inputPassword.getText().toString();

        boolean valid = true;
        if (TextUtils.isEmpty(username) || username.length() < 3) {
            binding.inputLayoutUsername.setError("Username must be at least 3 characters");
            valid = false;
        } else {
            binding.inputLayoutUsername.setError(null);
        }

        if (TextUtils.isEmpty(password) || password.length() < 8) {
            binding.inputLayoutPassword.setError("Password must be at least 8 characters");
            valid = false;
        } else {
            binding.inputLayoutPassword.setError(null);
        }

        if (!valid) return;

        ApiService api = ServiceLocator.api(requireContext());
        AuthRequest req = new AuthRequest();
        req.username = username;
        req.password = password;

        binding.progressBar.setVisibility(View.VISIBLE);
        api.login(req).enqueue(new Callback<AuthResponse>() {
            @Override
            public void onResponse(@NonNull Call<AuthResponse> call, @NonNull Response<AuthResponse> response) {
                binding.progressBar.setVisibility(View.GONE);
                if (response.isSuccessful() && response.body() != null) {
                    Bundle args = new Bundle();
                    args.putString("userId", response.body().userId);
                    Navigation.findNavController(binding.getRoot()).navigate(R.id.action_loginFragment_to_inboxFragment, args);
                } else {
                    Toast.makeText(requireContext(), "Invalid username or password", Toast.LENGTH_SHORT).show();
                }
            }

            @Override
            public void onFailure(@NonNull Call<AuthResponse> call, @NonNull Throwable t) {
                binding.progressBar.setVisibility(View.GONE);
                Toast.makeText(requireContext(), "Network error", Toast.LENGTH_SHORT).show();
            }
        });
    }
}

