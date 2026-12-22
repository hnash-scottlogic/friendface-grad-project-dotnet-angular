namespace GradTraining.FriendFaceAPI.Data;

public class TransactionRunner(FriendFaceContext friendFaceContext) : ITransactionRunner
{
    private readonly FriendFaceContext _friendFaceContext = friendFaceContext;

    // The repositories are given the same FriendFaceContext for each request
    // (they are all registered as scoped), so every SaveChanges they make
    // inside work joins this transaction.
    public T RunInTransaction<T>(Func<T> work)
    {
        using var transaction = _friendFaceContext.Database.BeginTransaction();

        // If work throws, Commit is never reached and disposing the
        // transaction rolls back everything it saved.
        var result = work();
        transaction.Commit();
        return result;
    }
}
