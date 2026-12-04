
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out CyberGuard source code'
                checkout scm
            }
        }

        stage('Build') {
            steps {
                echo 'Building CyberGuard Docker image'
                sh 'docker build -t cyberguard:latest .'
            }
        }

        stage('Test') {
            steps {
                echo 'Checking Docker image'
                sh 'docker image inspect cyberguard:latest'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying CyberGuard'
                sh '''
                    docker rm -f cyberguard-app || true
                    docker run -d \
                      --name cyberguard-app \
                      --restart unless-stopped \
                      -p 8081:5000 \
                      cyberguard:latest
                '''
            }
        }

        stage('Verify') {
            steps {
                sh 'sleep 5'
                sh 'curl -f http://localhost:8081/health'
            }
        }
    }
}
