@echo off
echo Starting all Connectify services...

echo Starting AuthService (.NET)...
start "AuthService" cmd /c "cd /d f:\Whatsapp\Fully_Working_Backend\AuthService\AuthService && title AuthService && dotnet run"

echo Starting UserService (Spring Boot)...
start "UserService" cmd /c "cd /d f:\Whatsapp\Fully_Working_Backend\UserService\UserService && title UserService && mvn spring-boot:run"

echo Starting Monolithic Chat Service (Spring Boot)...
start "Monolithic" cmd /c "cd /d f:\Whatsapp\Fully_Working_Backend\Monolithic-fixed\Monolithic-fixed\Monolithic && title Monolithic Chat && mvnw.cmd spring-boot:run"

echo Starting Connectify Frontend (React Vite)...
start "Frontend" cmd /c "cd /d f:\Whatsapp\Connectify && title Connectify Frontend && npm run dev"

echo All services have been launched in separate windows!
echo You can now close this window.
pause
