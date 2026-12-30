pipeline {    
    agent {
        docker {
            image'mcr.microsoft.com/playwright:v1.66.1-noble'
            args'-u root --entrypoint='
            }
        }

        parameters {

        booleanParam(name: 'ISTAG', defaultValue: true, description: 'lancer avec tag ?')

        choice(name: 'TAGS', choices: ['@inval', '@Smoke', '@tnr'], description: 'choisi un tag')

    }


    stages {
     
     
          stage('installer les dependances ') {
            steps {
                sh 'npm install'
            }
        }

        stage('vérifier que playwirght est installé') {
            steps {
                sh 'npx playwright --version'
            }
        }




          stage('lancer les tests') {
            steps {
                sh 'npx playwright test'
            }
        }

                stage('lancer avec des tags') {
            steps {
              script {
                  if(params.ISTAG==true){
                    sh "npx playwright test --grep '${params.TAGS}'"
                } else {
                    sh "npx playwright test"
                }
              }
                
            }
        }


      
    }
}