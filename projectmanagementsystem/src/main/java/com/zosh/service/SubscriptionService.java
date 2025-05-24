package com.zosh.service;

import com.zosh.Model.PlaneType;
import com.zosh.Model.Subscription;
import com.zosh.Model.User;

public interface SubscriptionService {
    Subscription createSubscription(User user);

    Subscription getUserSubscription(Long userId) throws Exception;

    Subscription upgradeSubscription(Long userId , PlaneType planeType);

    boolean isValid(Subscription subscription);
}
