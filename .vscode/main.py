
usuario_correto = "Elias"
idade_correta = 15


def verificar_nome_correto(): 
    nome = input("Digite seu nome: ") 
    while nome.lower() != usuario_correto.lower(): 
        print("Você não é o usuário!")
        nome = input("Digite seu nome: ") 

    print("Nome correto!")
    return nome 
   


def verificar_idade_correta():
    idade = int(input("Digite sua idade: "))
    while idade != idade_correta:
        print("Idade incorreta!")

    idade = int(input("Digite sua idade: "))

    print("Idade correta")
    return idade 



verificar_nome_correto() 
verificar_idade_correta()  


print(f"Olá!, {usuario_correto} você tem {idade_correta}.")


import sys

def senha():
    senha = input("Digite sua senha: ")
    if senha == "234456":
        print("Senha correta!")
    else:
        print("Senha incorreta!")
        exit() == False 

senha()

  
import sys


Deseja_entrar = input("Deseja entrar no seu sistema? (s/n): ").strip().lower() == "s"

if Deseja_entrar == False:
    print("Você optou por não entrar.")
    exit() == False 

else:
    print("Espere um pouco...") 

Ronaldo = input("Digite o nome do melhor: ").lower() == "ronaldo" 
print("O melhor é", Ronaldo)

if Ronaldo == True: 
    print("Siuuuu!!")

else:
    print("Não é o melhor.")

a = 20
b = 325
print(a + b)

import time

for i in range(5):
    time.sleep(2)
    print("Entando no sistema...") 


a = int(input("Escolhe um número de 0 a 10: ")) 

while a == 5:
    print("Acertou!")
    break 
while a != 5:
    print("Errou!")
    a = int(input("Digite um número de 0 a 10: "))

print("Acerou!")
       
print(f"Bem-vindo ao Sistema {usuario_correto}")  

lista = ["Elias", "Olá", "novamente"]  

for i in range (len(lista)):
    print(lista[i])  
 
import time

elias = "Olá, Elias! Bem-vindo ao sistema."

def elias_sistema():
    print(f"{elias}")  
    time.sleep(2) 

elias_sistema()   
     

    











