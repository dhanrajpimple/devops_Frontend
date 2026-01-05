pipeline {
  agent any

  stages {

    stage('Checkout Code') {
      steps {
        git branch: 'main',
            url: 'https://github.com/dhanrajpimple/devops_Frontend.git'
      }
    }

    stage('Build Docker Image') {
      steps {
        sh '''
          docker build -t react-app:latest .
        '''
      }
    }
  }
}
