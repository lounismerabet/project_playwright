pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.59.1-noble'
            args '-u root --entrypoint='
        }
    }

    stages {
        stage('version playwright'){
            steps{
                sh "npx playwright --version"
            }
        }
        // stage('installe les dependances'){
        //     steps{
        //         sh "npm install"
        //     }
        // }
        // stage('verifier dependeance'){
        //     steps{
        //         sh "node --version"
        //     }
        // }
        // stage('lancer le test'){
        //     steps{
        //         echo "npx playwright test"
        //     }
        // }
    }
}