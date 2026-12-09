#gastar = 5000
#guardar = 3000
#resto = float(Orçamento - gastar - guardar) 
#print ("O resto do orçamento é:", "R$" + str(resto))   


# grupos = {"Grupo1": ["Elias", "Nilton", "Ângelo"], 
#           "Grupo2": ["Dudu", "Etiene", "Fábio"], } 


# for grupo, integrantes in grupos.items():
#     for integrante in integrantes: 
#         avaliacao = float(input(f"Digite a nota da avaliação do integrante {integrante} do {grupo}: ")) 
#         prova = float(input(f"Digite a nota da prova do integrante {integrante} do {grupo}: "))
#         média_continua = float(input(f"Digite a nota da média contínua do integrante {integrante} do {grupo}: "))

#         media = (avaliacao + prova + média_continua) / 3 

#         if media >= 10:
#             print(f"{integrante} aprovado com a média final de {media:.2f}")  

#         elif media >= 5:
#             print(f"{integrante} vai a recurso com a média final de {media:.2f}")   

#         else:
#             print(f"{integrante} reprovado com a média final de {media:.2f}")  



# import time

# from main import elias_sistema

# nome = input("Digite seu nome: ")
# time.sleep(2) 
# print(f"Olá, {nome}!") 

# dinhiero = float(input("Quanto dinheiro você tem? "))
# gastos = float(input("Quanto você gastou? ")) 

# def calcular_resto(dinhiero, gastos): 
#     resto = dinhiero - gastos 
#     return resto

# match calcular_resto(dinhiero, gastos):  
#     case resto if resto  < 500:
#         print(f"Orçamento baixo! Você tem apenas R${resto:.2f} na conta.") 
#     case resto if resto >= 10000:
#         print(f"Orçamento rasulavel! Você tem R${resto:.2f} na conta.") 



# a = int(input("Digite um número: ")) 
# b = int(input("Digite outro número: "))

# def calculo(): 
#     resposta = a * b
#     while calculo:
#         if resposta == 10:
#             print(f"O resultado de {a}x{b} é {resposta}") 
#             break
#         else:
#             print(f"O resultado de {a}x{b} é {resposta}")
#             break

# calculo() 
 
# import math

# num1 = int(input("Digite o primeiro número: "))
# num2 = int(input("Digite o segundo número: ")) 
# resposta = ""
# operacao = input("Escolhe a operação pretendida: ") 

# match resposta: 
#     case resposta if operacao == "+":
#         print(num1 + num2)
#     case resposta if operacao == "-":
#         print(num1 - num2)
#     case resposta if operacao == "*":
#         print(num1 * num2)
#     case resposta if operacao == "/":
#         print(num1 / num2) 


# multiplicador = int(input("Digite um número: "))     


# for calculo in range(1, 13): 
#     resposta = multiplicador*calculo
#     print(f"{multiplicador}x{calculo}={resposta}") 


# import random 

# chute = int(input("Digite um número de 1 à 1000: ")) 

# while True:
#     num = random.randint(1, 1000) 
#     if chute == num:
#         print(f"Eu escolhi {num} e você {chute}.") 
#         break
#     else:
#         print(f"Você não acertou, eu escolhi {num} e você {chute}")
#         chute = int(input("Digite um número de 1 à 1000: ")) 
        
    
    
# import customtkinter as tk

# teste = tk.Tk() 
# teste.title("Novidade") 
# teste.geometry("800x600") 
# botao = tk.button(command="").pack 

# tk.Label(teste, text="Elias").pack() 
# teste.mainloop()
  
# import customtkinter as ctk

# ctk.set_appearance_mode("dark")

# def entrar_no_sistema():
#     kapolo = elias_p.get().strip()
#     gil = campo_sobrenome.get().strip()

#     if kapolo == "Elias" and gil == "Correia": 
#         mostrar.configure(text="Olá!, Elias", text_color="green") 
#     else:
#         mostrar.configure(text="Você não é o usuário!", text_color="red")
     

# teste = ctk.CTk()
# teste.title("Sistema do Elias")  
# teste.geometry("300x300") 

# label_elias = ctk.CTkLabel(teste,text="Usuário")
# label_elias.pack(pady=10) 

# elias_p = ctk.CTkEntry(teste,placeholder_text= "Digite seu nome")
# elias_p.pack(pady=10)

# elias = ctk.CTkLabel(teste, text="Sobrenome")
# elias.pack(pady=10) 

# campo_sobrenome = ctk.CTkEntry(teste,placeholder_text= "Digite seu sobrenome")
# campo_sobrenome.pack(pady=10)  

# botao = ctk.CTkButton(teste, text="Entrar", command=entrar_no_sistema) 
# botao.pack(pady=10)
# mostrar = ctk.CTkLabel(teste, text="")
# mostrar.pack(pady=10)

# teste.mainloop() 


# import customtkinter as ctk


# def logi_senha():
#     usuario = label_elias.get().strip()  
#     senha = campo_senha.get().strip()
#     if usuario == "elias.com" and senha == 123465:
#         mostrar.configure(text="Olá, Elias",text_color="green")
#     else:
#         mostrar.configure(text="Email ou senha errada",text_color="rede") 


# Nome = ctk.CTk()
# Nome.title("Login")
# Nome.geometry("300x300") 

# label_elias = ctk.CTkLabel(Nome,text="Email")  
# label_elias.pack(pady=10) 

# label_elias = ctk.CTkEntry(Nome,placeholder_text="Digite seu email") 
# label_elias.pack(pady=10) 

# campo_senha = ctk.CTkLabel(Nome,placeholder_text="Digite sua senha") 
# campo_senha.pack(pady=10) 

# campo_senha = ctk.CTkEntry(Nome,placeholder_text="Digite sua senha") 
# campo_senha.pack(pady=10)  

# botao = ctk.CTkButton(Nome, text="Entrar", command=logi_senha) 
# botao.pack(pady=10)

# mostrar = ctk.CTkLabel(Nome, text="") 
# mostrar.pack(pady=10) 


# Nome.mainloop()

