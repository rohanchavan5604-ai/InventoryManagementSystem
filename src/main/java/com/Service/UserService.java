package com.Service;

import com.Entity.User;
import com.Repository.UserRepository;
import com.dto.UserDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    UserRepository uresp;

    public String register(User u){
        User existinguser= uresp.findByUsername(u.getUsername());
        if(existinguser==null){
            User existingstaff= uresp.findByStaffid(u.getStaffid());
            if(existingstaff==null){
                u.setRole("Staff");
                uresp.save(u);
                return "Registration Successfully";
            }
            else{
             return   "You Already register with this staffid.please go for login";
            }
        }else {
            return "This username already exist. please try with another username";
        }
    }


    public User login(UserDTO userdto) {

        if (userdto.getUsername().equals("systemadmin") && userdto.getPassword().equals("admin@123")) {
            User adminuser = new User();
            adminuser.setRole("admin");
            adminuser.setFirstname("SystemAdmin");
            adminuser.setUsername("System Adminstrator");
            return adminuser;
        } else {

            User existinguser = uresp.findByUsername(userdto.getUsername());
            if (existinguser != null) {
                if (existinguser.getPassword().equals(userdto.getPassword())) {
                    return existinguser;
                } else {
                    return null;
                }
            } else {
                return null;
            }
        }
    }

}
