# Ekart SkinCare Store – Automated CI/CD Pipeline

## Project Overview

Ekart SkinCare Store is a simple Java Spring Boot web application developed to demonstrate an end-to-end DevOps CI/CD pipeline.

The project automates the process of building, testing, analyzing, containerizing, and deploying a Java application using Maven, SonarQube, Jenkins, Docker, Docker Hub, and AWS EC2.

The application displays skincare products with their names, prices, descriptions, and images.

## Application Features

- Displays four skincare products.
- Shows product images and prices.
- Simple and responsive web interface.
- REST API to retrieve product details.
- Automated build and deployment through Jenkins.

## Technologies Used

| Technology | Purpose |
|---|---|
| Java 11 | Application development |
| Spring Boot 2.7.18 | Backend framework |
| Maven | Build and dependency management |
| JUnit 5 | Unit testing |
| JaCoCo | Code coverage |
| SonarQube | Static code analysis |
| Git and GitHub | Source code management |
| Jenkins | CI/CD automation |
| Docker | Application containerization |
| Docker Hub | Docker image repository |
| AWS EC2 | Application hosting |
| Ubuntu | EC2 operating system |
| HTML, CSS, JavaScript | Frontend development |

## Application Products

1. Vitamin C Face Serum – ₹599
2. Gentle Face Wash – ₹349
3. Hydrating Moisturizer – ₹499
4. SPF 50 Sunscreen – ₹449

## CI/CD Pipeline Workflow

The project follows an automated CI/CD pipeline:

1. **Git Checkout:** Jenkins retrieves source code from the GitHub repository.
2. **Maven Build and Test:** Maven compiles the Java application and executes unit tests.
3. **SonarQube Analysis:** SonarQube analyzes code quality, maintainability, reliability, and security.
4. **Docker Build:** Jenkins creates a Docker image containing the application.
5. **Docker Push:** The generated image is pushed to Docker Hub.
6. **AWS EC2 Deployment:** Jenkins deploys the Docker container on the AWS EC2 instance.

## Architecture

GitHub → Jenkins → Maven Build and Test → SonarQube Analysis → Docker Build → Docker Hub → AWS EC2 → End User

## Docker Configuration

The application is packaged using a Dockerfile based on the Eclipse Temurin Java 11 runtime.

- Base image: eclipse-temurin:11-jre
- Working directory: /app
- Application JAR: ekart-devops-app-1.0.0.jar
- Container port: 8080

## AWS Deployment

The application is deployed on an Ubuntu-based AWS EC2 instance.

- Deployment method: Docker container
- Container name: ekart-container
- Docker image: srinithi004/ekart-skincare-store
- Host port: 8070
- Container port: 8080

**Application URL:** http://3.81.207.188:8070

## SonarQube Quality Results

Latest verified analysis:

- Quality Gate: Passed
- Code Coverage: 86.7%
- New Bugs: 0
- New Vulnerabilities: 0
- New Security Hotspots: 0
- Maintainability Rating: A
- Reliability Rating: A
- Security Rating: A

## How to Run Locally

### Prerequisites

- Java 11
- Maven
- Git

### Clone the Repository

```bash
git clone https://github.com/Srinithivenkatachalam/ekart-java-devops.git
cd ekart-java-devops
```

### Build and Test

```bash
mvn clean verify
```

### Run the Application

```bash
mvn spring-boot:run
```

Open the application:

http://localhost:8080

## GitHub Repository

https://github.com/Srinithivenkatachalam/ekart-java-devops

## Project Outcome

Successfully implemented an automated CI/CD pipeline for a Java Spring Boot application using industry-standard DevOps tools.

The project demonstrates source code management, automated build and testing, static code analysis, Docker containerization, image publishing, and deployment on AWS EC2.