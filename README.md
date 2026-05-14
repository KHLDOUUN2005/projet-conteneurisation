# Containerization Project — Full Stack App with Docker, Swarm & Kubernetes

> A complete 3-tier web application (React + Spring Boot + MySQL) fully containerized using Docker, orchestrated with Docker Swarm and deployed on a Kubernetes cluster.

---

##  Author

- **Name:** Khalid Elharmoud
- **GitHub:** [KHLDOUUN2005](https://github.com/KHLDOUUN2005)
- **Project:** Containerization of Applications — ASEDS S3 2024/2025

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Application Features](#application-features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Phase 0 — Application Development](#phase-0--application-development)
6. [Phase 1 — Docker Containerization](#phase-1--docker-containerization)
7. [Phase 2 — Docker Swarm](#phase-2--docker-swarm)
8. [Phase 3 — Kubernetes](#phase-3--kubernetes)
9. [How to Run](#how-to-run)

---

## Project Overview

This project demonstrates the full containerization lifecycle of a 3-tier web application:

- **Frontend:** React.js served by Nginx
- **Backend:** Java Spring Boot REST API
- **Database:** MySQL 8.0

The application is containerized using Docker, orchestrated with Docker Swarm for high availability, and deployed on a Kubernetes cluster using Minikube.

---

##  Application Features

- **List Students:** Displays all students in a table with name, date of birth, creation date, and average grade. Rows are highlighted in green if the average is above 10, and red if below or equal to 10.
- **Add Student:** A form to add a new student with name and date of birth. The creation date is set automatically.
- **View Grades:** Click on a student's name to view all their grades with course name and grade value. Each grade is color-coded (green/red).
- **Add Grade:** A form to add a grade to a student with course name and grade value.
- **Delete Student:** Deletes a student and all their grades automatically (cascade delete).
- **Delete Grade:** Deletes a specific grade for a student.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Axios, React Router |
| Backend | Java 17, Spring Boot 4.x, Spring Data JPA, Hibernate |
| Database | MySQL 8.0 |
| Containerization | Docker, Docker Compose |
| Orchestration | Docker Swarm, Kubernetes (Minikube) |
| Web Server | Nginx (serving React build) |
| Registry | Docker Hub, Local Private Registry |

---

## Project Structure

```
projet-conteneurisation/
├── backend/                          # Spring Boot application
│   ├── src/
│   │   └── main/
│   │       ├── java/com/projet/backend/
│   │       │   ├── config/           # CORS configuration
│   │       │   ├── controller/       # REST controllers
│   │       │   ├── dto/              # Data Transfer Objects
│   │       │   ├── model/            # JPA entities
│   │       │   ├── repository/       # Spring Data repositories
│   │       │   └── service/          # Business logic
│   │       └── resources/
│   │           └── application.properties
│   ├── Dockerfile                    # Multi-stage backend Dockerfile
│   └── pom.xml
├── frontend/                         # React application
│   ├── src/
│   │   ├── pages/
│   │   │   ├── StudentList.js        # Students list page
│   │   │   ├── StudentGrades.js      # Student grades page
│   │   │   ├── AddStudent.js         # Add student form
│   │   │   └── AddGrade.js           # Add grade form
│   │   ├── api.js                    # Axios configuration
│   │   └── App.js                    # React Router setup
│   └── Dockerfile                    # Multi-stage frontend Dockerfile
├── k8s/                              # Kubernetes manifests
│   ├── configmap.yml
│   ├── secret.yml
│   ├── mysql-statefulset.yml
│   ├── mysql-service.yml
│   ├── backend-deployment.yml
│   ├── backend-service.yml
│   ├── frontend-deployment.yml
│   ├── frontend-service.yml
│   ├── ingress.yml
│   ├── rbac.yml
│   ├── resource-quota.yml
│   └── disruption-budget.yml
├── docker-compose.yml                # Docker Compose file
├── docker-compose-swarm.yml          # Docker Swarm stack file
└── README.md
```

---

## Phase 0 — Application Development

### Backend (Spring Boot)

The backend is a REST API built with Spring Boot following a layered architecture:

**Entities:**
- `Student` — id, name, dateOfBirth, createdAt, grades
- `Grade` — id, courseName, gradeValue, student (ManyToOne)

**REST API Endpoints:**

| Method | URL | Description |
|---|---|---|
| GET | /students | Get all students with grades |
| GET | /students/{id} | Get one student |
| POST | /students | Create a student |
| DELETE | /students/{id} | Delete student + all grades |
| GET | /students/{id}/grades | Get grades for a student |
| POST | /students/{id}/grades | Add a grade to a student |
| DELETE | /students/grades/{gradeId} | Delete a grade |

**Key Spring Boot concepts used:**
- `@Entity`, `@ManyToOne`, `@OneToMany` — JPA relationships
- `@RestController`, `@GetMapping`, `@PostMapping`, `@DeleteMapping` — REST endpoints
- `@Autowired` — Dependency Injection
- `JpaRepository` — automatic CRUD operations
- `CascadeType.ALL` + `orphanRemoval` — cascade delete
- `@JsonIgnore` — prevent infinite JSON loops

### Frontend (React)

The frontend is built with React.js using functional components and hooks:

- `useState` — manage component state
- `useEffect` — fetch data on page load
- `useNavigate` — navigate between pages
- `useParams` — extract URL parameters
- `axios` — HTTP requests to the backend

**Pages:**
- `StudentList` — home page with students table
- `StudentGrades` — grades for a specific student
- `AddStudent` — form to create a student
- `AddGrade` — form to add a grade

---

## Phase 1 — Docker Containerization

### Docker Network

```bash
docker network create --driver bridge projet-network
```

A bridge network allows containers to communicate with each other using container names as hostnames.

### MySQL Container

```bash
docker run -d \
  --name mysql-container \
  --network projet-network \
  -e MYSQL_ROOT_PASSWORD=domrol \
  -e MYSQL_DATABASE=studentsdb \
  -v mysql-data:/var/lib/mysql \
  -p 3306:3306 \
  mysql:8.0
```

A **volume** (`mysql-data`) is used for persistent storage — data survives container deletion.

### Backend Dockerfile (Multi-stage)

```dockerfile
# Stage 1: Build
FROM maven:3.9-eclipse-temurin-17 AS builder
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline
COPY src ./src
RUN mvn package -DskipTests

# Stage 2: Run
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

**Best practices applied:**
- Multi-stage build (reduces image size from ~500MB to ~120MB)
- Separate dependency download step (Docker cache optimization)
- Lightweight JRE-only runtime image (Alpine)
- Skip tests during Docker build

### Frontend Dockerfile (Multi-stage)

```dockerfile
# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve
FROM nginx:alpine
RUN apk update && apk upgrade --no-cache
COPY --from=builder /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Best practices applied:**
- Multi-stage build (final image is only ~30MB)
- Nginx serves static React files efficiently
- `apk upgrade` fixes known vulnerabilities

### Build and Push Images

```bash
# Build images
docker build -t backend-image ./backend
docker build -t frontend-image ./frontend

# Scan for vulnerabilities
docker scout cves backend-image
docker scout cves frontend-image

# Push to Docker Hub
docker tag backend-image domroldocker/backend-image:latest
docker tag frontend-image domroldocker/frontend-image:latest
docker push domroldocker/backend-image:latest
docker push domroldocker/frontend-image:latest
```

### Run Containers

```bash
# Backend container
docker run -d \
  --name backend-container \
  --network projet-network \
  -p 8080:8080 \
  backend-image

# Frontend container
docker run -d \
  --name frontend-container \
  --network projet-network \
  -p 3000:80 \
  frontend-image
```

### Useful Docker Commands

```bash
# Inspect a container
docker inspect backend-container

# View container logs
docker logs backend-container

# Stop and remove all containers
docker stop frontend-container backend-container mysql-container
docker rm frontend-container backend-container mysql-container
```

### Private Registry

```bash
# Create local private registry
docker run -d --name private-registry -p 5000:5000 registry:2

# Push images to private registry
docker tag backend-image localhost:5000/backend-image:latest
docker tag frontend-image localhost:5000/frontend-image:latest
docker push localhost:5000/backend-image:latest
docker push localhost:5000/frontend-image:latest
```

### Docker Compose

Redeploy the entire application with a single command:

```bash
docker-compose up -d
```

The `docker-compose.yml` file defines all 3 services with:
- Health checks (MySQL readiness)
- `depends_on` (backend waits for MySQL)
- Persistent volumes
- Shared network

---

## Phase 2 — Docker Swarm

Docker Swarm provides high availability by running multiple replicas of each service with automatic load balancing and restart on failure.

### Initialize Swarm

```bash
docker swarm init
```

### Deploy Stack

```bash
docker stack deploy -c docker-compose-swarm.yml projet-stack
```

### Verify Services

```bash
docker stack services projet-stack
```

**Output:**
```
NAME                    MODE         REPLICAS   IMAGE
projet-stack_backend    replicated   2/2        domroldocker/backend-image:latest
projet-stack_frontend   replicated   2/2        domroldocker/frontend-image:latest
projet-stack_mysql      replicated   1/1        mysql:8.0
```

### Swarm Configuration Features

- **Replicas:** 2 instances of frontend and backend for high availability
- **Restart Policy:** Automatic restart on failure with max 3 attempts
- **Resource Limits:** CPU and memory limits per service
- **Overlay Network:** Cross-node container communication
- **Load Balancing:** Swarm automatically distributes traffic across replicas

### Remove Stack

```bash
docker stack rm projet-stack
```

---

## Phase 3 — Kubernetes

Kubernetes is the industry-standard container orchestration platform. We use Minikube to run a local cluster.

### Prerequisites

```bash
# Start Minikube
minikube start --driver=docker

# Enable Ingress addon
minikube addons enable ingress

# Start tunnel (for Ingress access)
minikube tunnel
```

### Create Namespace

```bash
kubectl create namespace exam
```

### Deploy Application

```bash
kubectl apply -f k8s/
```

### Kubernetes Resources

| Resource | File | Description |
|---|---|---|
| ConfigMap | configmap.yml | Non-sensitive configuration (DB URL, etc.) |
| Secret | secret.yml | Sensitive data (passwords, base64 encoded) |
| StatefulSet | mysql-statefulset.yml | MySQL with persistent storage, 2 replicas |
| Service (MySQL) | mysql-service.yml | Headless service for StatefulSet |
| Deployment (Backend) | backend-deployment.yml | Spring Boot, 2 replicas |
| Service (Backend) | backend-service.yml | ClusterIP service for backend |
| Deployment (Frontend) | frontend-deployment.yml | React/Nginx, 2 replicas |
| Service (Frontend) | frontend-service.yml | ClusterIP service for frontend |
| Ingress | ingress.yml | Route traffic via students.local domain |
| RBAC | rbac.yml | Role-based access control |
| ResourceQuota | resource-quota.yml | CPU/Memory limits for namespace |
| PodDisruptionBudget | disruption-budget.yml | Minimum available pods during disruptions |

### Health Probes

All deployments include three types of probes:

- **Liveness Probe:** Checks if the container is alive (restarts if not)
- **Readiness Probe:** Checks if the container is ready to serve traffic
- **Startup Probe:** Gives the container time to start before other probes begin

### Access the Application

Add to `C:\Windows\System32\drivers\etc\hosts`:
```
127.0.0.1 students.local
```

Then open: `http://students.local`

### Useful Kubectl Commands

```bash
# Get all resources in exam namespace
kubectl get all -n exam

# Get pods
kubectl get pods -n exam

# View pod logs
kubectl logs <pod-name> -n exam

# Describe a pod
kubectl describe pod <pod-name> -n exam

# Restart a deployment
kubectl rollout restart deployment/backend -n exam

# Get events
kubectl get events -n exam

# Check resource quotas
kubectl get resourcequota -n exam

# Check disruption budgets
kubectl get pdb -n exam
```

---

## How to Run

### Option 1 — Docker Compose (Recommended for local dev)

```bash
# Clone the repository
git clone https://github.com/KHLDOUUN2005/projet-conteneurisation.git
cd projet-conteneurisation

# Start everything
docker-compose up -d

# Access the app
open http://localhost:3000
```

### Option 2 — Docker Swarm

```bash
# Initialize swarm
docker swarm init

# Deploy stack
docker stack deploy -c docker-compose-swarm.yml projet-stack

# Access the app
open http://localhost:3000
```

### Option 3 — Kubernetes

```bash
# Start Minikube
minikube start --driver=docker
minikube addons enable ingress

# Deploy
kubectl apply -f k8s/

# Start tunnel (keep running)
minikube tunnel

# Add to hosts file: 127.0.0.1 students.local

# Access the app
open http://students.local
```

---

## Known Issues & Solutions

**MySQL Access Denied:**
After fresh MySQL container creation, run:
```sql
CREATE USER 'root'@'%' IDENTIFIED WITH mysql_native_password BY 'domrol';
GRANT ALL PRIVILEGES ON *.* TO 'root'@'%' WITH GRANT OPTION;
FLUSH PRIVILEGES;
```

**Backend CrashLoopBackOff in Kubernetes:**
Wait for MySQL to be fully ready, then restart the backend:
```bash
kubectl rollout restart deployment/backend -n exam
```

---

## Docker Images

| Image | Docker Hub | Size |
|---|---|---|
| Backend | domroldocker/backend-image | ~362MB |
| Frontend | domroldocker/frontend-image | ~30MB |
