pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.66.1-noble'
            args '-u root --entrypoint='
        }
    }
    triggers{
        // tests de nuit, du lundi au vendredi
       // cron('* * * * *')
        pollSCM('* * * * *')
    }
// hello
    parameters {
        booleanParam(name: 'ISTAG', defaultValue: true, description: 'lancer avec tag ?')
        booleanParam(name: 'ISNAVIGATEUR', defaultValue: true, description: 'lancer avec navigateur ?')
        choice(name: 'TAGS', choices: ['@inval', '@smoke', '@tnr'], description: 'choisir un tag')
        choice(name: 'BROWSERS', choices: ['chromium', 'firefox', 'webkit'], description: 'choisir un navigateur')
    }

    stages {
        stage('Installer les dépendances') {
            steps {
                sh 'npm install'
            }
        }

        stage('Vérifier que Playwright est installé') {
            steps {
                sh 'npx playwright --version'
            }
        }

        stage('Lancer les tests') {
            steps {
                script {
                    if (params.ISTAG && params.ISNAVIGATEUR) {
                        sh "npx playwright test --grep '${params.TAGS}' --project='${params.BROWSERS}'"
                    } else if (params.ISTAG) {
                        sh "npx playwright test --grep '${params.TAGS}'"
                    } else if (params.ISNAVIGATEUR) {
                        sh "npx playwright test --project='${params.BROWSERS}'"
                    } else {
                        sh 'npx playwright test'
                    }
                }
            }
        }
    }
}