package com.zosh.Repository;

import com.zosh.Model.Invitation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InvitationRepository extends JpaRepository<Invitation , Long> {
    Invitation findByEmail(String userEmail);

    Invitation findByToken(String token);
}
