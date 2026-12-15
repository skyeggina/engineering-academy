# Local Kubernetes clusters

Install Docker-compatible runtime, kubectl and Kind for your platform. Verify Docker is running before creating a cluster.

```bash
kind create cluster --name academy
kubectl --context kind-academy get nodes
kubectl --context kind-academy cluster-info
```

For optional multi-node practice, use [kind-multinode.yaml](kind-multinode.yaml):

```bash
kind create cluster --name academy-multi --config kind-multinode.yaml
kubectl --context kind-academy-multi get nodes
```

Clean up only your lab clusters with `kind delete cluster --name academy` or `kind delete cluster --name academy-multi`. Minikube and K3s are optional alternatives. These instructions are not yet tested on Windows or macOS.

References: [Kind](https://kind.sigs.k8s.io/docs/user/quick-start/), [kubectl](https://kubernetes.io/docs/tasks/tools/).
