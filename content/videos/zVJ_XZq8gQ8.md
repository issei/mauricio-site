---
id: zVJ_XZq8gQ8
slug: aws-transit-gateway
status: publicado
temas:
  - cloud-e-confiabilidade
resumo: "O vídeo explica o AWS Transit Gateway, o roteador regional que troca a teia de conexões ponto a ponto entre VPCs por um modelo hub-and-spoke: anexos como portas, tabelas de rotas como controle central e um exemplo de saída para a internet por uma VPC de inspeção."
fontes:
  - url: https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html
    titulo: "What is AWS Transit Gateway for Amazon VPC?"
    sustenta: "Documentação da AWS. Sustenta a definição do Transit Gateway como hub de trânsito de rede que interliga VPCs e redes locais, os tipos de anexo, entre eles VPC, VPN, gateway do Direct Connect, Connect e peering com outro Transit Gateway, e a cobrança por hora de anexo e por tráfego processado."
    verificada: true
  - url: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html
    titulo: "How AWS Transit Gateway works"
    sustenta: "Documentação da AWS. Sustenta o Transit Gateway como roteador virtual regional, a tabela de rotas padrão e as adicionais, cada anexo associado a uma única tabela, a propagação de rotas de VPC, VPN e Direct Connect, as rotas estáticas na VPC apontando para o Transit Gateway, o peering entre regiões e os exemplos de saída centralizada para a internet e de inspeção numa VPC com appliance de segurança."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-25
youtube:
  titulo: AWS Transit Gateway
  publicado_em: 2025-11-04
  duracao: PT5M54S
  descricao: |-
    Se sua arquitetura AWS está complexa com dezenas de VPCs, este vídeo é essencial!

    Cansado da complexidade do **VPC Peering** (que **não é transitivo**)? O **AWS Transit Gateway (TGW)** é o seu **roteador virtual regional** para simplificar a rede.

    Neste tutorial, focamos em 3 pontos cruciais para arquiteturas escaláveis e híbridas:
    1.  **Configuração do TGW:** Um hub **altamente disponível por design**.
    2.  **Roteamento Centralizado:** Aprenda a anexar múltiplas VPCs e a configurar rotas (ex: 0.0.0.0/0) nas tabelas da VPC apontando para o TGW.
    3.  **Migração de VPN:** Demonstramos a migração da conexão Site-to-Site VPN, destacando o uso do **BGP** e a **propagação de rotas** para anexos VPN.

    **Boas Práticas Essenciais:**
    *   Use **conexões VPN BGP** e **ative a propagação** de rotas.
    *   Crie **sub-redes separadas** para anexos TGW, mantendo as **NACLs de entrada/saída abertas**.
    *   O TGW permite compartilhamento **multi-conta** via AWS RAM.

    Domine a **melhor prática AWS** e otimize seus **custos por anexo e por GB transferido**.

    **#AWSTransitGateway #CloudNetworking #AWSVPC #VPNmigration**
  miniatura: https://i.ytimg.com/vi/zVJ_XZq8gQ8/maxresdefault.jpg
  visualizacoes: 25
  playlists: []
  legenda: automatica
  links_descricao: []
  coletado_em: 2026-11-07T22:16:07Z
---

## Quando a rede vira bagunça

Quando a infraestrutura na nuvem cresce, a rede pode virar uma bagunça. O vídeo apresenta o AWS Transit Gateway como solução: um maestro que faz todas as redes conversarem de forma organizada [00:00].

O roteiro tem cinco partes: o problema, o hub central, as peças da ferramenta, um caso de uso e o resumo do porquê isso importa [00:21].

## A teia de conexões

A cada VPC nova ou conexão com um escritório, o número de conexões ponto a ponto, como o VPC peering, cresce rápido [00:41]. O que era organizado vira uma teia de aranha difícil de gerenciar, auditar e proteger [00:41].

O problema não é só visual. Cada conexão tem as próprias rotas e regras de segurança e precisa ser gerenciada à parte. Isso gera custo operacional alto e deixa a arquitetura rígida [01:02].

## O hub central

O Transit Gateway troca a teia por um modelo centralizado [01:24]. Na documentação da AWS, ele é um roteador virtual regional para o tráfego entre VPCs e redes locais [01:24]. Cada rede precisa de uma única conexão com o Transit Gateway, e ele cuida do resto [01:44].

É o modelo *hub and spoke*: o Transit Gateway é o centro, e as VPCs e outras redes são os raios da roda. Tudo passa pelo centro, e o sistema fica mais simples e escalável [01:44].

## Anexos e tabelas de rotas

O Transit Gateway tem dois componentes principais [02:06].

Os anexos (*attachments*) são as portas de entrada e saída do hub. Toda rede que se liga ao Transit Gateway faz isso por um anexo [02:27]. O vídeo cita estes tipos [02:49]:

- VPCs [02:49].
- Túneis VPN que vêm do escritório [02:49].
- Links dedicados do Direct Connect [02:49].
- Outros Transit Gateways, inclusive de outras regiões [02:49].

As tabelas de rotas são os guardas de trânsito. Elas dizem por qual porta sai um pacote que chegou por outra porta, rumo a um destino. É aí que fica o controle central [02:49].

A diferença está no escopo [03:09]:

- A tabela de rotas da VPC cuida do trânsito dentro do bairro, ou seja, dentro daquela VPC [03:09].
- A tabela de rotas do Transit Gateway cuida do trânsito da cidade, entre todas as redes conectadas [03:31].

## Um caso de uso

O cenário é comum [03:49]. Duas VPCs de aplicação, A e B, não têm acesso direto à internet. Todo tráfego para a web passa por uma terceira VPC, C, com os firewalls e o NAT gateway. É um padrão clássico de segurança [03:52].

O caminho do pacote [04:13]:

1. O pacote sai da VPC A, e a tabela de rotas dela manda o tráfego para a internet pelo Transit Gateway [04:13].
2. No hub, a tabela de rotas do Transit Gateway envia o tráfego para o anexo da VPC C [04:13].
3. Na VPC C, o tráfego passa pela inspeção de segurança e só então sai para a internet pelo NAT gateway [04:33].

## Por que isso importa

O resumo tem três ganhos [04:55]:

- A arquitetura fica mais simples e mais fácil de escalar [04:55].
- O controle fica centralizado, com um ponto único para monitorar [04:55].
- Fica fácil compartilhar recursos, o que economiza tempo e dinheiro [04:55].

O vídeo cita uma frase que atribui ao guia oficial da AWS: o Transit Gateway não é só uma ferramenta, é uma mudança na forma de pensar a rede. A ideia é tratar a conectividade regional como serviço central, não como um monte de conexões gerenciadas à mão [05:15]. A pergunta final é onde um hub central poria ordem na sua própria infraestrutura [05:37].

## Perguntas frequentes

### Por que o VPC peering fica difícil de gerenciar em escala?

Porque cada par de redes precisa de uma conexão própria, com rotas e regras de segurança próprias. Com muitas VPCs, o número de conexões cresce rápido e a rede vira uma teia [01:02].

### Qual a diferença entre a tabela de rotas da VPC e a do Transit Gateway?

A da VPC decide o tráfego dentro dela e manda o resto para o Transit Gateway. A do Transit Gateway decide o tráfego entre todas as redes ligadas a ele, por meio dos anexos [03:31].
