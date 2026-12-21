pipeline {
  agent { label 'nodejs' }
  options { timestamps(); timeout(time: 10, unit: 'MINUTES') }
  stages {
    stage('Test') {
      steps { container('node') { sh 'node -v && npm test' } }
    }
  }
}
