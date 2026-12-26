---
id: ODuuUBUbUBI
slug: acelerando-deploys-na-aws-como-usar-o-cloudformation
status: publicado
temas:
  - cloud-e-confiabilidade
resumo: "O vídeo explica o modo Express do AWS CloudFormation: o que é a estabilização dos recursos, por que o modo padrão espera por ela, o que muda quando a operação termina assim que a configuração é aplicada, o ganho para quem itera com frequência e para agentes de IA, como ativar e quais cuidados tomar com rollback e stacks aninhadas."
fontes:
  - url: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-express-mode.html
    titulo: "Deploy AWS CloudFormation stacks faster with express mode"
    sustenta: "Documentação da AWS. Sustenta que o modo padrão espera a instância EC2 entrar no estado running, a recomendação do modo padrão quando a produção precisa confirmar que os recursos estão estabilizados, a sintaxe do parâmetro na AWS CLI, a opção --express no CDK e no SAM e o parâmetro que reativa o rollback."
    verificada: true
  - url: https://aws.amazon.com/pt/blogs/devops/how-cloudformation-express-mode-accelerates-your-development-cycle/
    titulo: "How CloudFormation express mode accelerates your development cycle"
    sustenta: "Post do blog de DevOps da AWS. Sustenta o exemplo de uma implantação do CloudFront de 5 a 10 minutos que passa a ter confirmação em menos de um minuto e a ressalva de que o recurso leva o mesmo tempo para ficar pronto nos dois modos."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-25
youtube:
  titulo: "Acelerando Deploys na AWS: Como usar o CloudFormation Express Mode!"
  publicado_em: 2026-07-03
  duracao: PT6M47S
  descricao: |-
    Você quer acelerar o seu ciclo de desenvolvimento e parar de esperar pela estabilização demorada dos seus recursos na nuvem? Neste vídeo, exploramos o novo AWS CloudFormation Express mode, uma funcionalidade desenhada para acelerar drasticamente os seus deploys

    No modo de implantação padrão, o CloudFormation aguarda que cada recurso alcance um estado totalmente estabilizado (pronto para receber tráfego) antes de relatar a conclusão da criação, o que pode levar vários minutos dependendo do serviço. 
    Com o modo Express, a operação é considerada concluída assim que a configuração do recurso é aplicada e aceita com sucesso pela API, permitindo que você continue iterando quase instantaneamente enquanto os recursos terminam de inicializar em segundo plano.

    https://aws.amazon.com/pt/blogs/devops/how-cloudformation-express-mode-accelerates-your-development-cycle/

    https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-express-mode.html

    #AWS #CloudFormation #DevOps #AWSCdk #AWSSam #CloudComputing #InteligenciaArtificial #DeployAutomático
  miniatura: https://i.ytimg.com/vi/ODuuUBUbUBI/maxresdefault.jpg
  visualizacoes: 12
  playlists: []
  legenda: automatica
  links_descricao:
    - https://aws.amazon.com/pt/blogs/devops/how-cloudformation-express-mode-accelerates-your-development-cycle/
    - https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-express-mode.html
  coletado_em: 2026-11-07T22:16:07Z
---
## O que é estabilização

Quem implanta infraestrutura na nuvem conhece a espera no terminal enquanto uma instância EC2 ou uma distribuição do CloudFront é criada [00:17]. O vídeo mostra como o modo Express do AWS CloudFormation reduz essa espera [00:30].

Estabilização é o processo de esperar até que um recurso recém-criado fique operacional e pronto para receber tráfego [00:54]. Quando a API responde que o recurso foi criado, isso não significa que ele já pode ser usado [01:05].

A instância EC2 é um exemplo. Segundo o vídeo, ela pode subir rápido, mas ainda precisa rodar scripts de inicialização e passar por verificações de integridade antes de ficar ativa [01:18]. A documentação da AWS é mais específica: no modo padrão, o CloudFormation espera até a instância entrar no estado `running`.

## O que muda no modo Express

No modo padrão, a implantação fica bloqueada até a estabilização completa dos recursos [02:05]. No modo Express, a operação é dada como concluída quando a API aceita a configuração [02:17].

O recurso continua a ficar pronto em segundo plano [02:53]. Segundo o blog da AWS, ele leva o mesmo tempo para ficar pronto nos dois modos: o que muda é o momento em que o CloudFormation avisa que terminou.

O vídeo mostra o efeito em quatro serviços [02:23]:

- **CloudFront:** a stack informa sucesso, enquanto a distribuição continua a ser implantada globalmente [02:30].
- **EC2:** a instância ainda pode estar rodando os scripts de inicialização [02:36].
- **AWS Lambda:** na exclusão, as interfaces de rede são limpas depois que o terminal já mostrou a operação como concluída [02:42].
- **ECS:** as tarefas de contêiner ainda podem estar iniciando [02:47].

## As dependências continuam valendo

O modo Express não muda a ordem de criação. Se um load balancer precisa do ID de um security group, o CloudFormation confirma que o ID existe antes de avançar [03:06].

## Ganhos no ciclo de iteração

O vídeo aponta três ganhos no dia a dia: validação rápida da configuração, acesso imediato aos ARNs e aos nomes de DNS gerados pela AWS e implantação mais rápida de stacks em sequência [03:25]. Com o nome de DNS em segundos, os scripts da próxima camada da aplicação já podem rodar [03:39].

## Agentes de IA e CI/CD

A automação segue um ciclo de quatro passos: implantar, observar o resultado, ajustar a configuração e implantar de novo [03:52]. Um agente de IA que cria infraestrutura depende de resposta rápida nesse ciclo, e não pode esperar 5 ou 10 minutos a cada ajuste no template [04:06].

Segundo o vídeo, o modo Express transforma uma implantação de 10 minutos numa confirmação de menos de 1 minuto [04:19]. No blog da AWS, esse ganho aparece num exemplo específico: uma implantação do CloudFront que levava de 5 a 10 minutos.

O modo também funciona com change sets. O modo de implantação é definido na criação do change set, e o CloudFormation o aplica na execução [04:44]. Assim, a equipe mantém a revisão prévia das mudanças [04:57].

## Como ativar

Na AWS CLI, basta acrescentar uma opção ao comando que cria, atualiza ou exclui a stack [05:10]. A documentação da AWS mostra a forma completa: `--deployment-config '{"mode": "EXPRESS"}'`.

No AWS CDK e no AWS SAM, a opção é `--express` [05:24].

## Cuidados antes de usar

- **Rollback:** a reversão automática de falhas vem desativada no modo Express, para que a pessoa corrija o código e implante de novo [05:45]. Dá para reativá-la por parâmetro no comando [05:56].
- **Stacks aninhadas:** o modo definido na stack principal vale para todas as stacks aninhadas [06:01].
- **StackSets:** na época do vídeo, o modo Express não tinha suporte a StackSets [06:06].

O vídeo termina com uma pergunta: a infraestrutura dita a velocidade do desenvolvimento ou é a velocidade que deve ditar como a infraestrutura reage [06:12]? A documentação da AWS traz um limite que o vídeo não menciona: em produção, quando é preciso confirmar que os recursos estão estabilizados, a recomendação é usar o modo padrão.

## Perguntas frequentes

### O modo Express deixa o recurso pronto mais cedo?

Não. A operação termina antes no terminal, mas o recurso continua a ficar pronto em segundo plano [02:53].

### O que acontece se uma implantação falhar no modo Express?

Por padrão, o CloudFormation não reverte a mudança, porque o rollback vem desativado [05:45]. É possível reativá-lo por parâmetro no comando [05:56].
