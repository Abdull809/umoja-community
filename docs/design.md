
# Umoja Community - Design Document

## 1. User Stories

1. As a visitor, I want to view all communities so that I can discover groups.
2. As a visitor, I want to search communities by name so that I can find specific groups.
3. As a visitor, I want to view a single community so that I can learn more about it.
4. As a member, I want to create a community so that people with similar interests can connect.
5. As a member, I want to view community descriptions and types so that I can choose relevant groups.
6. As an admin, I want to manage communities so that the platform remains organized.

## 2. Roles

### Admin
- Manage all communities.
- Monitor community information.
- Maintain platform organization.

### Member
- View available communities.
- Search communities by name.
- View community details.
- Create new communities.

## 3. Entities

### User
- id
- name
- email
- password
- role
- createdAt

### Community
- id
- name
- description
- type
- createdAt

### Membership
- id
- userId
- communityId
- joinedAt

### Post
- id
- userId
- communityId
- content
- createdAt

### Comment
- id
- postId
- userId
- content
- createdAt

## 4. API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Get all communities |
| GET | /api/communities?search=name | Search communities by name |
| GET | /api/communities/:id | Get a community by ID |
| POST | /api/communities | Create a new community |
