package service

import (
	"backend/internal/domain"
	"backend/internal/repository"
)

type UserService interface {
	CreateUser(req *domain.CreateUserRequest) (*domain.User, error)
	GetUser(id uint) (*domain.User, error)
	GetAllUsers() ([]domain.User, error)
	UpdateUser(id uint, req *domain.UpdateUserRequest) (*domain.User, error)
	DeleteUser(id uint) error
}

type userService struct {
	userRepo repository.UserRepository
}

func NewUserService(userRepo repository.UserRepository) UserService {
	return &userService{userRepo: userRepo}
}

func (s *userService) CreateUser(req *domain.CreateUserRequest) (*domain.User, error) {
	user := &domain.User{
		Name:  req.Name,
		Email: req.Email,
	}

	err := s.userRepo.Create(user)
	if err != nil {
		return nil, err
	}

	return user, nil
}

func (s *userService) GetUser(id uint) (*domain.User, error) {
	return s.userRepo.GetByID(id)
}

func (s *userService) GetAllUsers() ([]domain.User, error) {
	return s.userRepo.GetAll()
}

func (s *userService) UpdateUser(id uint, req *domain.UpdateUserRequest) (*domain.User, error) {
	user, err := s.userRepo.GetByID(id)
	if err != nil {
		return nil, err
	}

	if req.Name != "" {
		user.Name = req.Name
	}
	if req.Email != "" {
		user.Email = req.Email
	}

	err = s.userRepo.Update(user)
	if err != nil {
		return nil, err
	}

	return user, nil
}

func (s *userService) DeleteUser(id uint) error {
	return s.userRepo.Delete(id)
}