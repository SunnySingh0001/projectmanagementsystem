package com.zosh.controller;

import com.zosh.Model.User;
import com.zosh.Repository.UserRepository;
import com.zosh.config.JwtProvider;
import com.zosh.request.LoginRequest;
import com.zosh.response.AuthResponse;
import com.zosh.service.CustomerUserDetailsImpl;
import com.zosh.service.SubscriptionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder ;

    @Autowired
    private CustomerUserDetailsImpl customerUserDetails;

    @Autowired
    private SubscriptionService subscriptionService ;

    @PostMapping("/signup")
    public ResponseEntity<AuthResponse>createUserHandler(@RequestBody User user) throws Exception{

    User isUserExist = userRepository.findByEmail(user.getEmail());
    if(isUserExist != null){
       throw new Exception("email is already exist with another account ");
    }

    User createdUser = new User();
    createdUser.setPassword(passwordEncoder.encode(user.getPassword()));
    createdUser.setEmail(user.getEmail());
    createdUser.setFullName(user.getFullName());



    User savedUser = userRepository.save(createdUser) ;

    subscriptionService.createSubscription(savedUser);

    Authentication authentication = new UsernamePasswordAuthenticationToken(user.getEmail(),user.getPassword());
        SecurityContextHolder.getContext().setAuthentication(authentication);

        String jwt = JwtProvider.generateToken(authentication);

        AuthResponse res = new AuthResponse();
        res.setMessage("signup success");
        res.setJwt(jwt);

    return new ResponseEntity<>(res, HttpStatus.CREATED);

}

    @PostMapping("/signing")
   public ResponseEntity<AuthResponse> singing(@RequestBody LoginRequest loginRequest){

        String username = loginRequest.getEmail();
        String password = loginRequest.getPassword();

       Authentication authentication = autheticate(username , password);
       SecurityContextHolder.getContext().setAuthentication(authentication);

       String jwt = JwtProvider.generateToken(authentication);
        AuthResponse res = new AuthResponse();
        res.setMessage("singing success");
        res.setJwt(jwt);

        return new ResponseEntity<>(res , HttpStatus.CREATED);

   }


    private Authentication autheticate(String username, String password) {
        UserDetails userDetails = customerUserDetails.loadUserByUsername(username);
        if(userDetails == null){
           throw  new BadCredentialsException("Invalid username");
        }
        if(!passwordEncoder.matches(password, userDetails.getPassword())){
            throw new BadCredentialsException("Invalid ");
        }
        return new UsernamePasswordAuthenticationToken(userDetails,null,userDetails.getAuthorities());
    }
}
