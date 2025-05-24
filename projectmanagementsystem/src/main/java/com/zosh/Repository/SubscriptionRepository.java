package com.zosh.Repository;

import com.zosh.Model.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SubscriptionRepository extends JpaRepository<Subscription , Long> {
    Subscription findByUserId(Long userId);
}
