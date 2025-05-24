package com.zosh.Repository;

import com.zosh.Model.Chat;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ChatRepository extends JpaRepository<Chat , Long> {



}
