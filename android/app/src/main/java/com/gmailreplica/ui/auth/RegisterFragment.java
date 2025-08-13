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

import com.gmailreplica.data.remote.ApiService;
import com.gmailreplica.data.remote.ServiceLocator;
import com.gmailreplica.data.remote.dto.RegisterRequest;
import com.gmailreplica.data.remote.dto.UserDto;
import com.gmailreplica.databinding.FragmentRegisterBinding;

import retrofit2.Call;
import retrofit2.Callback;
import retrofit2.Response;

public class RegisterFragment extends Fragment {
    private FragmentRegisterBinding binding;

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        binding = FragmentRegisterBinding.inflate(inflater, container, false);
        binding.btnRegister.setOnClickListener(v -> attemptRegister());
        return binding.getRoot();
    }

    private void attemptRegister() {
        String username = binding.inputUsername.getText().toString().trim();
        String email = binding.inputEmail.getText().toString().trim();
        String name = binding.inputName.getText().toString().trim();
        String password = binding.inputPassword.getText().toString();
        String confirm = binding.inputConfirmPassword.getText().toString();

        boolean valid = true;
        if (TextUtils.isEmpty(username) || username.length() < 3) { binding.inputLayoutUsername.setError("Username must be at least 3 characters"); valid = false; } else { binding.inputLayoutUsername.setError(null);}        
        if (TextUtils.isEmpty(email) || !android.util.Patterns.EMAIL_ADDRESS.matcher(email).matches()) { binding.inputLayoutEmail.setError("Enter a valid email"); valid = false; } else { binding.inputLayoutEmail.setError(null);}        
        if (TextUtils.isEmpty(name) || name.length() < 2) { binding.inputLayoutName.setError("Enter your full name"); valid = false; } else { binding.inputLayoutName.setError(null);}        
        if (TextUtils.isEmpty(password) || password.length() < 8) { binding.inputLayoutPassword.setError("Password must be at least 8 characters"); valid = false; } else { binding.inputLayoutPassword.setError(null);}        
        if (!password.equals(confirm)) { binding.inputLayoutConfirmPassword.setError("Passwords do not match"); valid = false; } else { binding.inputLayoutConfirmPassword.setError(null);}        

        if (!valid) return;

        ApiService api = ServiceLocator.api(requireContext());
        RegisterRequest req = new RegisterRequest();
        req.username = username;
        req.email = email;
        req.name = name;
        req.password = password;

        binding.progressBar.setVisibility(View.VISIBLE);
        api.register(req).enqueue(new Callback<UserDto>() {
            @Override
            public void onResponse(@NonNull Call<UserDto> call, @NonNull Response<UserDto> response) {
                binding.progressBar.setVisibility(View.GONE);
                if (response.isSuccessful()) {
                    Toast.makeText(requireContext(), "Registered, please login", Toast.LENGTH_SHORT).show();
                    requireActivity().onBackPressed();
                } else if (response.code() == 409) {
                    Toast.makeText(requireContext(), "Username already exists", Toast.LENGTH_SHORT).show();
                } else {
                    Toast.makeText(requireContext(), "Registration failed", Toast.LENGTH_SHORT).show();
                }
            }

            @Override
            public void onFailure(@NonNull Call<UserDto> call, @NonNull Throwable t) {
                binding.progressBar.setVisibility(View.GONE);
                Toast.makeText(requireContext(), "Network error", Toast.LENGTH_SHORT).show();
            }
        });
    }
}

