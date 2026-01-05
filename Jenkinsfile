pipeline {
  agent any

  stages {

    stage('Checkout Code') {
      steps {
        git branch: 'main',
            url: 'https://github.com/dhanrajpimple/devops_Frontend.git'
      }
    }

    stage('Build React App inside Node') {
      agent {
        docker {
          image 'node:18-alpine'
        }
      }
      steps {
        sh '''
          npm install
          npm run build
        '''
      }
    }

    stage('Build Docker Image') {
      steps {
        sh 'docker build -t react-app:latest .'
      }
    }
  }
}
