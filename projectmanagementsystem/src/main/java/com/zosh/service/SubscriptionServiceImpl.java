package com.zosh.service;

import com.zosh.Model.PlaneType;
import com.zosh.Model.Subscription;
import com.zosh.Model.User;
import com.zosh.Repository.SubscriptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class SubscriptionServiceImpl  implements SubscriptionService {

    @Autowired
    private SubscriptionRepository subscriptionRepository;

    @Autowired
    private UserService userService ;

    @Override
    public Subscription createSubscription(User user) {

        Subscription subscription = new Subscription();
        subscription.setUser(user);
        subscription.setSubscriptionStartDate(LocalDate.now());
        subscription.setGetSubscriptionEndDate(LocalDate.now().plusMonths(12));
        subscription.setPlaneType(PlaneType.FREE);
        subscription.setValid(true);

        return subscriptionRepository.save(subscription);
    }

    @Override
    public Subscription getUserSubscription(Long userId) throws Exception {

        Subscription subscription = subscriptionRepository.findByUserId(userId);
        if(!isValid(subscription)){
             subscription.setPlaneType(PlaneType.FREE);
             subscription.setGetSubscriptionEndDate(LocalDate.now().plusMonths(12));
             subscription.setSubscriptionStartDate(LocalDate.now());
        }
        return subscriptionRepository.save(subscription);
    }

    @Override
    public Subscription upgradeSubscription(Long userId, PlaneType planeType) {
        Subscription subscription = subscriptionRepository.findByUserId(userId);
        subscription.setPlaneType(planeType);
        subscription.setSubscriptionStartDate(LocalDate.now());
        if(planeType.equals(PlaneType.ANNUALLY)){
            subscription.setGetSubscriptionEndDate(LocalDate.now().plusMonths(12));
        }else {
            subscription.setGetSubscriptionEndDate(LocalDate.now().plusMonths(1));
        }
        return subscriptionRepository.save(subscription) ;
    }

    @Override
    public boolean isValid(Subscription subscription) {
        if(subscription.getPlaneType().equals(PlaneType.FREE)){
             return true ;
        }

        LocalDate endDate = subscription.getGetSubscriptionEndDate();
        LocalDate currentDate = LocalDate.now();

        return endDate.isAfter(currentDate) || endDate.isEqual(currentDate);
    }
}
