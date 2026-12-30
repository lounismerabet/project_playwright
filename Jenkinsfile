pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.59.1-noble'
            args '-u root --entrypoint='
        }
    }
    parameters {


        booleanParam(name: 'ISTAG', defaultValue: true, description: 'voulez vous lancer avec tag?')

        choice(name: 'TAGS', choices: ['@inval', '@smoke', '@tnr'], description: 'choose a tag')
       
    }

    
        
        stages {
        stage('lancer les tests') {
            steps {
                script{
                    if (params.ISTAG==true){sh " npx playwright test --grep '${params.TAGS}'"}
                    else {sh 'npx playwright test'}
                }

              
                }
                

          
            }

        }
        stage('version playwright'){
            steps{
                sh "npx playwright --version"
            }
        }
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