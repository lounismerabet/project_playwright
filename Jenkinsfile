pipeline {
    agent {
        docker {
            image 'Playwright:latest'
            args '-u root --entrypoint='
        }
    }

    stages {
        
        stage('installe les dependances'){
            steps{
                sh "npm install"
            }
        }
        stage('verifier dependeance'){
            steps{
                sh "node --version"
            }
        }
        stage('lancer le test'){
            steps{
                echo "npx playwright test"
            }
        }
    }
}